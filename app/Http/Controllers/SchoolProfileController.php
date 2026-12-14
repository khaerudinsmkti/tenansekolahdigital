<?php

namespace App\Http\Controllers;

use App\Models\SchoolSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class SchoolProfileController extends Controller
{
    /**
     * Show the form for managing school profile, vision/mission, core values & hero banner.
     */
    public function edit(): Response
    {
        $setting = SchoolSetting::getSetting();

        return Inertia::render('publisher/school-profile', [
            'profile' => [
                'name' => $setting->name,
                'school_motto' => $setting->school_motto,
                'accreditation' => $setting->accreditation,
                'profile_description' => $setting->profile_description,
                'vision' => $setting->vision,
                'mission' => $setting->mission,
                'profile_image_url' => $setting->profile_image_url,
                'hero_badge' => $setting->hero_badge,
                'hero_title' => $setting->hero_title,
                'hero_highlight' => $setting->hero_highlight,
                'hero_description' => $setting->hero_description,
                'hero_image_url' => $setting->hero_image_url,
                'hero_images' => is_array($setting->hero_images) && count($setting->hero_images) > 0
                    ? array_values($setting->hero_images)
                    : ($setting->hero_image_path ? [$setting->hero_image_path] : []),
                'hero_images_urls' => $setting->hero_images_urls,
                'hero_pillars' => $setting->hero_pillars,
                'core_values' => $setting->core_values,
                'address' => $setting->address,
                'city' => $setting->city,
                'principal_name' => $setting->principal_name,
            ],
            'school_name' => $setting->name,
        ]);
    }

    /**
     * Update the school profile, vision/mission, core values & hero banner in storage.
     */
    public function update(Request $request): RedirectResponse
    {
        $setting = SchoolSetting::getSetting();

        // Decode JSON strings if sent via multipart FormData
        if (is_string($request->input('core_values'))) {
            $decodedCoreValues = json_decode($request->input('core_values'), true);
            if (is_array($decodedCoreValues)) {
                $request->merge(['core_values' => $decodedCoreValues]);
            }
        }

        if (is_string($request->input('hero_pillars'))) {
            $decodedHeroPillars = json_decode($request->input('hero_pillars'), true);
            if (is_array($decodedHeroPillars)) {
                $request->merge(['hero_pillars' => $decodedHeroPillars]);
            }
        }

        if (is_string($request->input('existing_hero_images'))) {
            $decodedExistingHero = json_decode($request->input('existing_hero_images'), true);
            if (is_array($decodedExistingHero)) {
                $request->merge(['existing_hero_images' => $decodedExistingHero]);
            }
        }

        $validated = $request->validate([
            'school_motto' => 'nullable|string|max:255',
            'accreditation' => 'nullable|string|max:100',
            'profile_description' => 'required|string|max:5000',
            'vision' => 'required|string|max:2000',
            'mission' => 'required|string|max:5000',
            'profile_image' => 'nullable|file|mimes:jpeg,png,jpg,webp|max:5120',
            'remove_image' => 'nullable|boolean',
            'hero_badge' => 'nullable|string|max:255',
            'hero_title' => 'nullable|string|max:255',
            'hero_highlight' => 'nullable|string|max:255',
            'hero_description' => 'nullable|string|max:2000',
            'hero_image' => 'nullable|file|mimes:jpeg,png,jpg,webp|max:5120',
            'hero_images' => 'nullable|array|max:8',
            'hero_images.*' => 'file|mimes:jpeg,png,jpg,webp|max:5120',
            'existing_hero_images' => 'nullable|array',
            'existing_hero_images.*' => 'string',
            'remove_hero_image' => 'nullable|boolean',
            'hero_pillars' => 'nullable|array|min:1|max:8',
            'hero_pillars.*.title' => 'required|string|max:150',
            'hero_pillars.*.description' => 'required|string|max:500',
            'core_values' => 'nullable|array|min:1|max:8',
            'core_values.*.title' => 'required|string|max:150',
            'core_values.*.description' => 'required|string|max:500',
        ], [
            'profile_description.required' => 'Profil singkat sekolah wajib diisi.',
            'vision.required' => 'Visi sekolah wajib diisi.',
            'mission.required' => 'Misi sekolah wajib diisi.',
            'profile_image.mimes' => 'Format gambar harus berupa JPG, PNG, atau WEBP.',
            'profile_image.max' => 'Ukuran file gambar maksimal 5 MB.',
            'hero_image.mimes' => 'Format gambar hero harus berupa JPG, PNG, atau WEBP.',
            'hero_image.max' => 'Ukuran file gambar hero maksimal 5 MB.',
            'core_values.*.title.required' => 'Judul nilai utama wajib diisi.',
            'core_values.*.description.required' => 'Deskripsi nilai utama wajib diisi.',
        ]);

        $imagePath = $setting->profile_image_path;

        if ($request->boolean('remove_image')) {
            if ($imagePath && Storage::disk('public')->exists($imagePath)) {
                Storage::disk('public')->delete($imagePath);
            }
            $imagePath = null;
        }

        if ($request->hasFile('profile_image')) {
            if ($imagePath && Storage::disk('public')->exists($imagePath)) {
                Storage::disk('public')->delete($imagePath);
            }
            $imagePath = $request->file('profile_image')->store('school-profile', 'public');
        }

        $currentHeroImages = is_array($setting->hero_images) && count($setting->hero_images) > 0
            ? array_values(array_filter($setting->hero_images))
            : ($setting->hero_image_path ? [$setting->hero_image_path] : []);

        $finalHeroImages = $currentHeroImages;

        if ($request->has('existing_hero_images')) {
            $kept = array_values(array_filter($validated['existing_hero_images'] ?? []));
            foreach ($currentHeroImages as $oldPath) {
                if (! in_array($oldPath, $kept, true) && Storage::disk('public')->exists($oldPath)) {
                    Storage::disk('public')->delete($oldPath);
                }
            }
            $finalHeroImages = $kept;
        }

        if ($request->boolean('remove_hero_image')) {
            foreach ($finalHeroImages as $oldPath) {
                if (Storage::disk('public')->exists($oldPath)) {
                    Storage::disk('public')->delete($oldPath);
                }
            }
            $finalHeroImages = [];
        }

        if ($request->hasFile('hero_image')) {
            $finalHeroImages[] = $request->file('hero_image')->store('school-profile', 'public');
        }

        if ($request->hasFile('hero_images')) {
            foreach ($request->file('hero_images') as $file) {
                if ($file->isValid()) {
                    $finalHeroImages[] = $file->store('school-profile', 'public');
                }
            }
        }

        $finalHeroImages = array_values(array_unique(array_filter($finalHeroImages)));
        $heroImagePath = $finalHeroImages[0] ?? null;

        $updateData = [
            'school_motto' => $validated['school_motto'] ?? null,
            'accreditation' => $validated['accreditation'] ?? null,
            'profile_description' => $validated['profile_description'],
            'vision' => $validated['vision'],
            'mission' => $validated['mission'],
            'profile_image_path' => $imagePath,
            'hero_image_path' => $heroImagePath,
            'hero_images' => ! empty($finalHeroImages) ? $finalHeroImages : null,
        ];

        if ($request->has('hero_badge')) {
            $updateData['hero_badge'] = $validated['hero_badge'] ?: null;
        }
        if ($request->has('hero_title')) {
            $updateData['hero_title'] = $validated['hero_title'] ?: null;
        }
        if ($request->has('hero_highlight')) {
            $updateData['hero_highlight'] = $validated['hero_highlight'] ?: null;
        }
        if ($request->has('hero_description')) {
            $updateData['hero_description'] = $validated['hero_description'] ?: null;
        }
        if (! empty($validated['hero_pillars'])) {
            $updateData['hero_pillars'] = array_values($validated['hero_pillars']);
        }
        if (! empty($validated['core_values'])) {
            $updateData['core_values'] = array_values($validated['core_values']);
        }

        $setting->update($updateData);

        \App\Services\PwaManifestService::syncManifest();

        return back()
            ->with('success', 'Profil, Nilai-Nilai Utama, dan Hero Banner Sekolah berhasil diperbarui!')
            ->with('flash_message', 'Profil, Nilai-Nilai Utama, dan Hero Banner Sekolah berhasil diperbarui!');
    }

    /**
     * Quick update for Hero Banner directly from the public homepage or hero manager.
     */
    public function updateHero(Request $request): RedirectResponse
    {
        $setting = SchoolSetting::getSetting();

        if (is_string($request->input('hero_pillars'))) {
            $decodedHeroPillars = json_decode($request->input('hero_pillars'), true);
            if (is_array($decodedHeroPillars)) {
                $request->merge(['hero_pillars' => $decodedHeroPillars]);
            }
        }

        if (is_string($request->input('existing_hero_images'))) {
            $decodedExistingHero = json_decode($request->input('existing_hero_images'), true);
            if (is_array($decodedExistingHero)) {
                $request->merge(['existing_hero_images' => $decodedExistingHero]);
            }
        }

        $validated = $request->validate([
            'hero_badge' => 'nullable|string|max:255',
            'hero_title' => 'required|string|max:255',
            'hero_highlight' => 'required|string|max:255',
            'hero_description' => 'required|string|max:2000',
            'hero_image' => 'nullable|file|mimes:jpeg,png,jpg,webp|max:5120',
            'hero_images' => 'nullable|array|max:8',
            'hero_images.*' => 'file|mimes:jpeg,png,jpg,webp|max:5120',
            'existing_hero_images' => 'nullable|array',
            'existing_hero_images.*' => 'string',
            'remove_hero_image' => 'nullable|boolean',
            'hero_pillars' => 'nullable|array|min:1|max:8',
            'hero_pillars.*.title' => 'required|string|max:150',
            'hero_pillars.*.description' => 'required|string|max:500',
        ], [
            'hero_title.required' => 'Judul utama hero banner wajib diisi.',
            'hero_highlight.required' => 'Teks highlight hero banner wajib diisi.',
            'hero_description.required' => 'Deskripsi hero banner wajib diisi.',
            'hero_image.mimes' => 'Format gambar hero harus berupa JPG, PNG, atau WEBP.',
            'hero_image.max' => 'Ukuran file gambar hero maksimal 5 MB.',
        ]);

        $currentHeroImages = is_array($setting->hero_images) && count($setting->hero_images) > 0
            ? array_values(array_filter($setting->hero_images))
            : ($setting->hero_image_path ? [$setting->hero_image_path] : []);

        $finalHeroImages = $currentHeroImages;

        if ($request->has('existing_hero_images')) {
            $kept = array_values(array_filter($validated['existing_hero_images'] ?? []));
            foreach ($currentHeroImages as $oldPath) {
                if (! in_array($oldPath, $kept, true) && Storage::disk('public')->exists($oldPath)) {
                    Storage::disk('public')->delete($oldPath);
                }
            }
            $finalHeroImages = $kept;
        }

        if ($request->boolean('remove_hero_image')) {
            foreach ($finalHeroImages as $oldPath) {
                if (Storage::disk('public')->exists($oldPath)) {
                    Storage::disk('public')->delete($oldPath);
                }
            }
            $finalHeroImages = [];
        }

        if ($request->hasFile('hero_image')) {
            $finalHeroImages[] = $request->file('hero_image')->store('school-profile', 'public');
        }

        if ($request->hasFile('hero_images')) {
            foreach ($request->file('hero_images') as $file) {
                if ($file->isValid()) {
                    $finalHeroImages[] = $file->store('school-profile', 'public');
                }
            }
        }

        $finalHeroImages = array_values(array_unique(array_filter($finalHeroImages)));
        $heroImagePath = $finalHeroImages[0] ?? null;

        $setting->update([
            'hero_badge' => $validated['hero_badge'] ?: null,
            'hero_title' => $validated['hero_title'],
            'hero_highlight' => $validated['hero_highlight'],
            'hero_description' => $validated['hero_description'],
            'hero_image_path' => $heroImagePath,
            'hero_images' => ! empty($finalHeroImages) ? $finalHeroImages : null,
            'hero_pillars' => ! empty($validated['hero_pillars']) ? array_values($validated['hero_pillars']) : $setting->hero_pillars,
        ]);

        return back()
            ->with('success', 'Hero Banner di halaman publik berhasil diperbarui!')
            ->with('flash_message', 'Hero Banner di halaman publik berhasil diperbarui!');
    }
}


